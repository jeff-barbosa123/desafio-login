import { strict as assert } from 'assert'
import { fazerLogin } from '../src/login.js'

describe('fazerLogin', () => {

  it('deve retornar sucesso com credenciais corretas', () => {
    assert.equal(fazerLogin('ana@email.com', 'ana123'), 'Login realizado com sucesso')
  })

  it('deve retornar mensagem de credencial expirada', () => {
    assert.equal(fazerLogin('bruno@email.com', 'bruno456'), 'Renove suas credenciais')
  })

  it('deve retornar erro quando usuario nao existe', () => {
    assert.equal(fazerLogin('naoexiste@email.com', 'qualquer'), 'Credenciais incorretas')
  })

  it('deve retornar erro quando senha esta incorreta', () => {
    assert.equal(fazerLogin('ana@email.com', 'senhaErrada'), 'Credenciais incorretas')
  })

})