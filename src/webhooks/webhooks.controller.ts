
import { Controller, Post, Body, Headers } from '@nestjs/common';

@Controller('webhooks')
export class WebhooksController {
  @Post('student')
  receiveWebhook(
    @Body() data: any,
    @Headers('x-webhook-secret') secret: string,
  ) {
    if (secret !== process.env.WEBHOOK_SECRET) {
      return { success: false, message: 'Invalid webhook secret' };
    }

    return {
      success: true,
      message: 'Webhook received',
      data,
    };
  }
}
