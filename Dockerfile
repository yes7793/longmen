# 使用特定版本的Nginx Alpine镜像以确保稳定性
FROM nginx:1.25.3-alpine

# 标签信息
LABEL maintainer="龙门系统"
LABEL description="龍門 - 古风体验 - 静态网站部署容器"

# 创建非root用户以提高安全性
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# 设置工作目录
WORKDIR /usr/share/nginx/html

# 复制项目文件到Nginx web根目录
COPY --chown=appuser:appgroup . .

# 设置适当的文件权限
RUN chmod -R 755 /usr/share/nginx/html

# 配置Nginx以非root用户运行
RUN sed -i 's/^user nginx;/user appuser;/g' /etc/nginx/nginx.conf
RUN mkdir -p /var/cache/nginx /var/run /var/log/nginx \
    && chown -R appuser:appgroup /var/cache/nginx /var/run /var/log/nginx /etc/nginx/conf.d

# 暴露端口80供Web流量使用
EXPOSE 80

# 添加健康检查指令
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

# 容器启动时以非root用户启动Nginx服务
USER appuser
CMD ["nginx", "-g", "daemon off;"]