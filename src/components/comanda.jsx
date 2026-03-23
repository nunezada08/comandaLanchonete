import styles from "./comanda.module.css"

function Comanda({ pedidos }) {
    const subtotal = pedidos.reduce((acc, item) => {
        return acc + (item.precoUnitario * item.quantidade )
    }, 0)

    const taxaTotal = subtotal * 0.10
    const valorTotal = subtotal + taxaTotal


    return(
        <>
        <div className={styles.recibo}>
            <div className={styles.cabecalho}>
                <h2>🧾 Resumo do pedido:</h2>
                <p> Mesa 04 - Atendente: João Ferrari</p>
            </div>

            <ul className={styles.lista}>
                {pedidos.map((item) => {
                    const subtotalItem = item.precoUnitario * item.quantidade

                    return (
                        <li key={item.id} className={styles.itemLista}>
                            <div className={styles.nomeQuantidade}>
                                <span>{item.nome}</span>
                                <span>x{item.quantidade}</span>
                            </div>
                            <span>R$ {subtotalItem.toFixed(2)}</span>


                        </li>
                    )
                    
                })}
            </ul>
            <hr className={styles.linhaDivisoria} />
            <div className={styles.subtotalDiv}>
                <span>Subtotal:</span>
                <span>R$ {subtotal.toFixed(2)}</span>
            </div>
            <div className={styles.taxaDiv}>
                <span>Taxa de serviço (10%):</span>
                <span className={styles.taxaTotal}>R$ {taxaTotal.toFixed(2)}</span>
            </div>

            <div className={styles.totalDiv}>
                <span>Total a pagar:</span>
                <span className={styles.valorTotal}>R$ {valorTotal.toFixed(2)}</span>
            </div>

        </div>
        </>
    )
} 

export default Comanda