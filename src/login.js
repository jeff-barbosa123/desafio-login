const usuarios = [
  { id: 1, nome: 'Ana Lima', email: 'ana@email.com', senha: 'ana123', expirado: false },
  { id: 2, nome: 'Bruno Souza', email: 'bruno@email.com', senha: 'bruno456', expirado: true },
  { id: 3, nome: 'Carla Dias', email: 'carla@email.com', senha: 'carla789', expirado: false },
]

function fazerLogin(email, senha) {
  let user = null

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email === email) {
      user = usuarios[i]
      break
    }
  }

  if (user === null) return 'Credenciais incorretas'

  if (user.expirado === true) {
    return 'Renove suas credenciais'
  }

  if (user.senha != senha) return 'Credenciais incorretas'

  return 'Login realizado com sucesso'
}

export { fazerLogin }