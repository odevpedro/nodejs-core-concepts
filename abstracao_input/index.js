import inquirer from 'inquirer'
import { media } from './media.js'

const validar = valor => Number.isFinite(Number(valor)) && valor.trim() !== ''
  ? true
  : 'Informe um número válido.'

const { p1, p2 } = await inquirer.prompt([
  { name: 'p1', message: 'Qual a primeira nota?', validate: validar },
  { name: 'p2', message: 'Qual a segunda nota?', validate: validar }
])

console.log('A média é ' + media(Number(p1), Number(p2)))
