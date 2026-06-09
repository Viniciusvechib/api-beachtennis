const { PRISMA } = require("../utils")

async function buscar() {
    try {
        return await PRISMA.professor.findMany();
    } catch (error) {
        return {
            tipo: "error",
            mensagem: `Erro: ${error.message}`
        }
    }
}

async function criar(dados) {
    try {
        const professor = await PRISMA.professor.create({
            data: dados
        });

        if (professor.id) {
            return {
                tipo: "success",
                mensagem: "Registro criado com sucesso"
            }
        }

        return {
            tipo: "warning",
            mensagem: `Erro: ${professor}`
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
        const professor = await PRISMA.professor.update({
            data: dados,
            where: {
                id: Number(id)
            }
        });

        if (professor.id) {
            return {
                tipo: "success",
                mensagem: "Registro atualizado com sucesso"
            }
        }

        return {
            tipo: "warning",
            mensagem: `Erro: ${professor}`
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
        const professor = await PRISMA.professor.delete({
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