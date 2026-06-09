const { PRISMA } = require("../utils")

async function buscar() {
    try {
        return await PRISMA.turma.findMany({
            include: {
                professor: true,
                quadra: true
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
        const turma = await PRISMA.turma.create({
            data: dados
        });

        if (turma.id) {
            return {
                tipo: "success",
                mensagem: "Registro criado com sucesso"
            }
        }

        return {
            tipo: "warning",
            mensagem: `Erro: ${turma}`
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
        const turma = await PRISMA.turma.update({
            data: dados,
            where: {
                id: Number(id)
            }
        });

        if (turma.id) {
            return {
                tipo: "success",
                mensagem: "Registro atualizado com sucesso"
            }
        }

        return {
            tipo: "warning",
            mensagem: `Erro: ${turma}`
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
        const turma = await PRISMA.turma.delete({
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