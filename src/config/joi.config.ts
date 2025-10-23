import * as Joi from 'joi';

export const JoiConfig = Joi.object({
   NODE_ENV: Joi.string().valid(
      'local',
      'develop',
      'staging',
      'qa',
      'production',
   ),
   PORT: Joi.number().default(3000),
   MYSQL_ROOT_PASSWORD: Joi.string().default(''),
   MYSQL_DATABASE: Joi.string().required(),
   MYSQL_USER: Joi.string().required(),
   MYSQL_PASSWORD: Joi.string().default(''),
   MYSQL_HOST_PORT: Joi.number().required(),
   MYSQL_CONTAINER_PORT: Joi.number().required(),
   TYPEORM_SYNCHRONIZE: Joi.string()
      .valid('true', 'false')
      .default('false')
      .custom((value) => value === 'true'),
   TYPEORM_MIGRATIONS: Joi.string()
      .valid('true', 'false')
      .default('false')
      .custom((value) => value === 'true'),
   TYPEORM_LOGS: Joi.string()
      .valid('true', 'false')
      .default('false')
      .custom((value) => value === 'true'),
   JWT_SECRET: Joi.string().required(),
   EXPIRED_TIME_TOKEN_STRING: Joi.string().default('1 hora'),
   EXPIRED_TIME_TOKEN: Joi.string().default('1h'),
   EXPIRED_TOKEN_LOGIN: Joi.string().default('24h'),
   URL_HOST: Joi.string().required(),
   URL_LOGIN: Joi.string().required(),
   URL_ERROR: Joi.string().required(),
});
