import { users } from "./../data/users";
import { products } from "./../data/Products";
import { ancoras } from "./../data/ancoras";

import Button from "./common/Button";
import CardUser from "./common/CardUser";
import ProductCard from "./common/ProductCard";
import Header from "./layout/Header";

export function Lesson1() {
    return (
        <section className="flex flex-col gap-5 jus items-center">
            <Header titulo="Lição nº 1" links={ancoras} />

            <div className="space-x-3">
                <Button text="Cadastrar" variant="primary" onClick={() => alert('Cadastrando...')} />
                <Button text="Retroceder" variant="secondary" onClick={() => alert('voltando...')} />
                <Button text="Retroceder" variant="danger" onClick={() => alert('voltando...')} />
            </div>
            
            <article >
                <h4 className="text-slate-600 font-medium">
                    Dados com MockData
                </h4>
                <div className="flex gap-4">

                    <CardUser name="Lúco" age={20} email="fortunato@hotmail.com" status={false} />
                    {
                        users.map(user => (
                            <CardUser key={user.id} name={user.name} age={user.idade} email={user.email} status={user.status} />
                        ))
                    }
                </div>

                <div className="flex gap-4">
                    {
                        products.map(product => (
                            <ProductCard key={product.id} name={product.name} preco={product.price} categoria={product.category} stock={product.stock} />
                        ))
                    }
                </div>
            </article>
        </section>
    )
}