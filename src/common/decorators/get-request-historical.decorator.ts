import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetRequestHistoricalDecorator = createParamDecorator(
   (_: unknown, ctx: ExecutionContext) => {
      const req = ctx.switchToHttp().getRequest();
      return req.historical;
   },
);
