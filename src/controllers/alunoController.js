const { PRISMA } = require("../utils")

async function buscar() {
    try {
        return await PRISMA.aluno.findMany({
            include: {
                turma: {
                    include: {
                        professor: true,
                        quadra: true
                    }
                }
            }
        });
    } catch (error) {
        return {
            tipo: "error",
            mensagem: `Erro: ${error.message}`
        }
    }
}

async function criar(dados) {
    try {
        const aluno = await PRISMA.aluno.create({
            data: dados
        });

        if (aluno.id) {
            return {
                tipo: "success",
                mensagem: "Registro criado com sucesso"
            }
        }

        return {
            tipo: "warning",
            mensagem: `Erro: ${aluno}`
        }

    } catch (error) {
        return {
            tipo: "error",
            mensagem: `Erro: ${error.message}`
        }
    }
}

async function editar(dados, id) {
    try {
        const aluno = await PRISMA.aluno.update({
            data: dados,
            where: {
                id: Number(id)
            }
        });

        if (aluno.id) {
            return {
                tipo: "success",
                mensagem: "Registro atualizado com sucesso"
            }
        }

        return {
            tipo: "warning",
            mensagem: `Erro: ${aluno}`
        }
    } catch (error) {
        return {
            tipo: "error",
            mensagem: `Erro: ${error.message}`
        }
    }
}

async function deletar(id) {
    try {
        const aluno = await PRISMA.aluno.delete({
            where: {
                id: Number(id)
            }
        });

        return {
            tipo: "success",
            mensagem: "Registro deletado com sucesso"
        }
    } catch (error) {
        return {
            tipo: "error",
            mensagem: `Erro: ${error.message}`
        }
    }
}

module.exports = {
    buscar,
    criar,
    editar,
    deletar
}