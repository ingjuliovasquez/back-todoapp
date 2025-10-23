import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetAuthIdDecorator = createParamDecorator(
   (_: unknown, ctx: ExecutionContext) => {
      const req = ctx.switchToHttp().getRequest();

      return { authId: req.auth, historicalId: req.historical };
   },
);
