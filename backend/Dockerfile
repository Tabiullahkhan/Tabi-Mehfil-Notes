FROM node:18

# create working directory
WORKDIR /app

# copy dependency files
COPY package*.json ./

# install dependencies
RUN npm install

# copy project files
COPY . .

# expose backend port
EXPOSE 5000

# start backend server
CMD ["node", "server.js"]
