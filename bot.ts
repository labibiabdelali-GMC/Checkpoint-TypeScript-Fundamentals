import dotenv from 'dotenv';
dotenv.config();

import { App, ExpressReceiver } from '@slack/bolt';
import type { Request, Response, NextFunction } from 'express';
import type { SlackCommandMiddlewareArgs, SlackEventMiddlewareArgs, AllMiddlewareArgs } from '@slack/bolt';

interface SlackConfig {
  botToken: string;
  signingSecret: string;
  port: number;
}

function loadConfig(): SlackConfig {
  return {
    botToken: process.env.SLACK_BOT_TOKEN ?? '',
    signingSecret: process.env.SLACK_SIGNING_SECRET ?? '',
    port: parseInt(process.env.PORT ?? '3000', 10),
  };
}

function createReceiver(signingSecret: string): ExpressReceiver {
  return new ExpressReceiver({ signingSecret });
}

function registerMiddleware(receiver: ExpressReceiver): void {
  receiver.router.post('/slack/events', (req: Request, res: Response, next: NextFunction): void => {
    if (req.body?.type === 'url_verification') {
      res.status(200).send({ challenge: req.body.challenge as string });
      return;
    }
    next();
  });
}

function createApp(config: SlackConfig, receiver: ExpressReceiver): App {
  return new App({ token: config.botToken, receiver });
}

function registerCommands(app: App): void {
  app.command('/hello', async ({ command, ack, say }: SlackCommandMiddlewareArgs): Promise<void> => {
    await ack();
    await say(`Hello, <@${command.user_id}>!`);
  });
}

function registerEventListeners(app: App): void {
  app.message(async ({ message, logger }: SlackEventMiddlewareArgs<'message'> & AllMiddlewareArgs): Promise<void> => {
    const msg: any = message;
    const user: string = msg.user ?? 'unknown';
    const text: string = msg.text ?? '(no text)';
    const channel: string = msg.channel ?? 'unknown';
    const logLine: string = `[${channel}] <${user}>: ${text}`;
    logger.info(logLine);
    console.log(logLine);
  });
}

async function startApp(app: App, port: number, config: SlackConfig): Promise<void> {
  console.log(`Config: token=${config.botToken.slice(0, 10)}..., secret=${config.signingSecret.slice(0, 6)}..., port=${config.port}`);
  await app.start(port);
  console.log(`Bolt app is running on port ${port}!`);
}

(async (): Promise<void> => {
  const config: SlackConfig = loadConfig();
  const receiver: ExpressReceiver = createReceiver(config.signingSecret);
  registerMiddleware(receiver);
  const app: App = createApp(config, receiver);
  registerCommands(app);
  registerEventListeners(app);
  await startApp(app, config.port, config);
})();
