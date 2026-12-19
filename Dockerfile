# Warehouse map server in a container:  docker build -t warehouse-map .   then   docker run -p 5173:5173 -e API_KEY=change-me warehouse-map
FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY data ./data
COPY schema ./schema
COPY scripts ./scripts
COPY src ./src
COPY viewer ./viewer
COPY designer ./designer
COPY docs ./docs
COPY dist ./dist
COPY types ./types
ENV HOST=0.0.0.0 PORT=5173 STATE_FILE=/data/state.json
# not as root: the server only needs to read the app and write /data
RUN mkdir -p /data && chown node:node /data && chmod -R a-w /app
USER node
VOLUME ["/data"]
EXPOSE 5173
HEALTHCHECK --interval=30s --timeout=3s CMD node -e "require('http').get('http://127.0.0.1:'+process.env.PORT+'/api/health',r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))"
CMD ["node", "scripts/live-server.js"]
