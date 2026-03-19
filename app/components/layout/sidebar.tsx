import { NavLink } from "../ui/nav-link";
import { Home, Package, Settings } from 'lucide-react';

export function Sidebar(){
    return(
        <aside>
            <h1>SaaS Core</h1>

            <nav>
                <NavLink href="/">
                    <Home size={20}/>Dashboard
                </NavLink>
                <NavLink href="/products">
                    <Package size={20}>Produtos
                        

                    </Package>
                </NavLink>
            </nav>
            <div>
                <NavLink href="/settings">
                    <Settings size={20}>configuracao</Settings>
                </NavLink>
            </div>
        </aside>
    );
}