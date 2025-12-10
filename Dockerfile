FROM node:10-alpine

WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install

COPY . ./
ARG RELEASE
ENV REACT_APP_RELEASE=$RELEASE
RUN yarn build && \
    touch build/env.js && chown node:node build/env.js

USER node
ENV BABEL_DISABLE_CACHE=1

CMD yarn start:server
