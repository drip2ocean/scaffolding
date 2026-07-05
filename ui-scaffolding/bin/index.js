#!/usr/bin/env node

const lib = require('ui-scaffolding-lib/lib')

// process导入方式发生了变化
const argv = require('node:process').argv

const command = argv[2]

console.log('argv', argv)

lib[command]?.()


