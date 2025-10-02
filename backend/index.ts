import {Telegraf} from "telegraf";
import {message} from 'telegraf/filters';
import {PrismaClient} from './generated/prisma';
import {Keypair} from '@solana/web3.js';

const prismaClient = new PrismaClient();

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN!)

bot.start( async (ctx) => {
    let ctx2 = ctx;
    const existingUser = await prismaClient.users.findFirst({
        where: {
            tgUserId: ctx.chat.id.toString()
        }
    })
    if (existingUser) {
        const publickey = existingUser.publicKey;
        ctx.reply(`Welcome to the Idoeverything Telegram Bot, a trading bot on SOL. Here is your public key ${publickey}.You can trade on Solana now. `)
        
    }
    else{
        const keypair = Keypair.generate();
        await prismaClient.users.create({
            data: {
                tgUserId: ctx.chat.id.toString(),
                publicKey: keypair.publicKey.toBase58(),
                privateKey: keypair.secretKey.toString(),           
             }

        })
        const publickey = keypair.publicKey.toString();
        ctx.reply(`Welcome to the Idoeverything Telegram Bot, a trading bot on SOL. Here is your public key ${publickey} . 
        You can trade on Solana now. `)
        
    }

})

bot.launch()

