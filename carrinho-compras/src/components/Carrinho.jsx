import styles from "./Carrinho.module.css"

function Carrinho({compras}){
    const valorTotal = compras.reduce((acc, item) => {
        return acc + (item.preco * item.quantidade);
}, 0);

    return(
        <>
            <div className={styles.containerCarrinho}>
                <div className={styles.tituloResumo}>🛒 Resumo da Compra</div>

                <ul className={styles.listaProdutos}>

                    {compras.map((item) => {
                        const subTotalItem = item.preco * item.quantidade;

                        return (
                            <li key={item.id} className={styles.cardItem}>

                                    <img src={item.imagem} className={styles.fotoProduto}></img>

                                <div className={styles.infoProduto}>
                                    <h3>{item.nome}</h3>
                                    <p>{item.quantidade}</p>
                                </div>
                                
                                <div className={styles.precoBox}>
                                    <span>R$ {subTotalItem.toFixed(2)}</span>
                                </div>
                            </li>
                        )
                    })}
                </ul>
                <hr className={styles.linhaDivisoria}/>
                
                <div className={styles.totalBox}>
                    <span>Total a Pagar:</span>
                    <span className={styles.valorDestaque}>R$ {valorTotal.toFixed(2)}</span>
                </div>

                <div className={styles.botaoFinalizar}>Finalizar Compra</div>

            </div>
        </>
    )
}

export default Carrinho