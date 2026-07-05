#!/usr/bin/env node

const { Command } = require('commander')
const process = require('node:process')
const pkg = require('../package.json')

const program = new Command()

// 全局配置
program
  .name(Object.keys(pkg.bin)[0])
  .usage('<command> [options]')
  .version(pkg.version)
  .option('-d, --debug', 'Bootstrap debug mode', false)

// clone命令

// program.command('clone').description('clone repo').usage('clone <source> [destination]')
const clone = program.command('clone')
clone
  .description('clone a repo <source> [destination]')
  .usage('clone <source> [destination]')
  .option('-f, --force', '是否强制复制')

program
  .command('service [port]')
  .usage('service [port]')
  .description('start service at some port')
  .action(port => {
    console.log('port', port)
  })

// 最后调用解析方法
program.parse(process.argv)
