#!/usr/bin/env node

const yargs = require('yargs')
const { hideBin } = require('yargs/helpers')
const lib = require('ui-scaffolding-lib/lib')

// process导入方式发生了变化
const process = require('node:process')

const arg = hideBin(process.argv)
const cli = yargs(arg)

const argv = cli
  .usage(`Usage: ${cli.$0} <command> [options]`)
  .strict()
  .recommendCommands()
  .alias('h', 'help')
  .alias('v', 'version')
  .wrap(cli.terminalWidth())
  .options({
    debug: {
      type: 'boolean',
      describe: 'Bootstrap debug mode',
      alias: 'd'
    }
  })
  .group(['debug'], 'Dev option')
  .command(
    'init [name]',
    'Do init a project',
    yargs => {
      yargs.option('name', {
        type: 'string',
        describe: 'Name of a project',
        alias: 'n'
      })
    },
    argv => {
      console.log(argv)
    }
  )
  .command({
    command: 'list',
    aliases: ['ls', 'la', 'll'],
    describe: 'List local package',
    builder: yargs => {},
    handler: argv => {
      console.log('argv', argv)
    }
  }).argv
