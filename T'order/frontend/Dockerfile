# 대회 당일 기술 스택에 맞게 수정하세요
# 예시: React/Next.js + Node.js

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

# 개발 모드 실행 (hot reload)
CMD ["npm", "run", "dev"]
