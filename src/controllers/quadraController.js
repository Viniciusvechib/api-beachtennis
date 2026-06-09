const { PRISMA } = require("../utils")

async function buscar() {
    try {
        return await PRISMA.quadra.findMany();
    } catch (error) {
        return {
            tipo: "error",
            mensagem: `Erro: ${error.message}`
        }
    }
}

async function criar(dados) {
    try {
        const quadra = await PRISMA.quadra.create({
            data: dados
        });

        if (quadra.id) {
            return {
                tipo: "success",
                mensagem: "Registro criado com sucesso"
            }
        }

        return {
            tipo: "warning",
            mensagem: `Erro: ${quadra}`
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
        const quadra = await PRISMA.quadra.update({
            data: dados,
            where: {
                id: Number(id)
            }
        });

        if (quadra.id) {
            return {
                tipo: "success",
                mensagem: "Registro atualizado com sucesso"
            }
        }

        return {
            tipo: "warning",
            mensagem: `Erro: ${quadra}`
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
        const quadra = await PRISMA.quadra.delete({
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