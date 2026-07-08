# Step 1: Node.js alpine image (lightweight) runtime use karenge
FROM node:18-alpine

# Step 2: Container ke andar working directory create karenge
WORKDIR /app

# Step 3: package files ko pehle copy karenge caching ke liye
COPY package*.json ./

# Step 4: Saare node modules install karenge
RUN npm install

# Step 5: Baki bacha hua poora code copy karenge container mein
COPY . .

# Step 6: Vite ka default dev port expose karenge
EXPOSE 5173

# Step 7: Application ko host configuration ke sath run karenge
CMD ["npm", "run", "dev", "--", "--host"]