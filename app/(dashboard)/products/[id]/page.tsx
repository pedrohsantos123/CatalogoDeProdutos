interface ProductDetailsProps{
    params: {id: string};
}

export default function ProductDetailsProps( {params} : ProductDetailsProps){
    return(
        <div>
            <h2>Detalhes do Produto</h2>

            <div>
                <p>Exibindo informacoes do ID.</p>

                <code>{params.id}</code>
            </div>
        </div>
    );
}