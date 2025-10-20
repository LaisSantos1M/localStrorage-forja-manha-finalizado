$(document).ready(function(){
    //recuperação do carrinho do localStorage
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || []
    //atribuir a uma variavel a lista do html
    const listaElement = $("#lista")
    //atribuir o total a variavel total do id do html
     const totalElement = $("#total")

     function exibirCarrinho(){
        listaElement.empty()
        let totalPreco = 0 

        $.each(carrinho, function(index, item){
            const listItem = $("<liv>").text(`${item.desc} - Preco:$${item.preco}` )

            //criar botão para remover o item 
            const removeButton = $("<button>").text("❌").css("margin-left", "10px").click(function(){
                  removerItem(index)
            })

            listItem.append(removeButton)
            listaElement.append(listItem)

            totalPreco += item.preco

        })  

            totalElement.text(`total: $${totalPreco.toFixed(2)}`)
     }

     function removerItem(index){
        carrinho.splice(index, 1)
        localStorage.setItem("carrinho", JSON.stringify(carrinho))
        exibirCarrinho()
     }
 
     exibirCarrinho()
})

function gerar(){
    const listaElement = document.getElementById("lista")
    const totalElement = document.getElementById("total")

    const listaClone = listaElement.cloneNode(true)

    $(listaClone).find("button").remove()

    const listaHtml = listaClone.innerHTML
    const totalHtml = totalElement.innerHTML

    const conteudoHTML = `
    <html>
        <head>
             <meta charset="UTF-8">
        <head>
        <body>
            <h1>PEDIDO CONFIRMADO</h1>
            <h3>Agradecemos sua compra e sua preferncia! Volte sempre!!</h3>
        <body>
        <br>
        ${listaHtml}
        <br>
        <br>
        ${totalHtml}
        <br>
    <html>

    `
    const blod = new Blob([conteudoHTML], {type: "application/msword"})
    const link = document.createElement("a")

    link.href = URL.createObjectURL(blod)
    link.download = "pedido.doc"
    link.click()
    document.getElementById("pedido").style.display = "block"


}

function successClose(){
    document.getElementById("pedido").style.display = "none"
}