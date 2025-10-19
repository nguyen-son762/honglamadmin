# Stage 1: build React app
FROM node:18 AS build
WORKDIR /app

# Copy dependency trước để cache
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Khai báo ARG để build-time env
ARG VITE_BASE_API_URl
ENV VITE_BASE_API_URl=$VITE_BASE_API_URl

# Copy source cần thiết
COPY . .

# Build ra dist (hoặc build nếu CRA)
RUN yarn build

# Stage 2: serve with nginx
FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Xóa file mặc định
RUN rm -rf ./*

# Copy build/dist vào nginx
COPY --from=build /app/dist .
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
