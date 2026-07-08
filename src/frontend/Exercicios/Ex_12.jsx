import styles from "./Container.module.css";

const Ex_12 = () => {
    return (
        <section>
            <h2 className="text-lg font-semibold text-cyan-700 uppercase">
                Exercicio 12 - Formulario de validação e estilização .CSS
            </h2>

            <main>
                {/* Geometric background  */}
                <div className={styles.bg_geo}>
                    <div className={styles.stripe}></div>
                </div>

                <nav>
                    <div className={styles.logo_wrap}>
                        <div className={styles.logo_icon}>

                        </div>
                        <div className={styles.logo_text}>
                            <div className={styles.brand_main}>Emprega Angola</div>
                            <div className={styles.brand_country}>Sistema de Emprego</div>
                        </div>
                    </div>

                    <div className={styles.nav_links}>
                        <a href="#">Início</a>
                        <a href="#">Sobre</a>
                        <a href="#">Ajuda</a>
                        <div className={styles.flag_badge}>
                            🇦🇴 PT
                        </div>
                    </div>
                </nav>

                <div className={styles.page}>
                    <div className={styles.auth_card}>

                        <div className={styles.tab_bar}>
                            <button className={styles.tab_btn} id="tab_login">
                                Iniciar Sessão
                            </button>
                            <button className={styles.tab_btn} id="tab_register" >
                                Criar Conta
                            </button>
                        </div>
                        {/* --------------------- */}

                        {/* -------------- */}

                        <section className={styles.panel} id="panel-register">
                            <div className={styles.card_header}>
                                <div className={styles.avatar_ring}>
                                   
                                </div>
                                <h2 className={styles.card_title}>Criar conta</h2>
                                <p className={styles.card_subtitle}>Junte-se a milhares de angolanos</p>
                            </div>

                            <div className={styles.card_body}>
                                <div className={styles.two_col}>
                                    <div className={styles.form_group}>
                                        <label className={styles.form_label}>Nome</label>
                                        <div className={styles.input_wrap}>
                                            
                                            <input className={styles.input_field} type="text" placeholder="Nome" />
                                        </div>
                                    </div>
                                    <div className={styles.form_group}>
                                        <label className={styles.form_label}>Apelido</label>
                                        <div className={styles.input_wrap}>
                                            
                                            <input className={styles.input_field} type="text" placeholder="Apelido" />
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.form_group}>
                                    <label className={styles.form_label}>Email</label>
                                    <div className="input-wrap">
                                        
                                        <input className="input-field" type="email" placeholder="o.seu@email.com" />
                                    </div>
                                </div>

                                <div className="two-col">
                                    <div className={styles.form_group}>
                                        <label className={styles.form_label}>Telefone</label>
                                        <div className="input-wrap">
                                            
                                            <input className="input-field" type="tel" placeholder="+244 9XX XXX XXX" />
                                        </div>
                                    </div>
                                    <div className={styles.form_group}>
                                        <label className={styles.form_label}>Província</label>
                                        <div className="input-wrap">
                                            
                                            <select className="input-field select-field">
                                                <option >Selecionar</option>
                                                <option>Luanda</option>
                                                <option>Benguela</option>
                                                <option>Huambo</option>
                                                <option>Cabinda</option>
                                                <option>Huíla</option>
                                                <option>Bié</option>
                                                <option>Malanje</option>
                                                <option>Uíge</option>
                                                <option>Outra</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.form_group}>
                                    <label className={styles.form_label}>Perfil</label>
                                    <div className={styles.input_wrap}>
                                        
                                        <select className={styles.input_field}>
                                            <option value="">Selecionar tipo de conta</option>
                                            <option>Candidato a emprego</option>
                                            <option>Empregador / Empresa</option>
                                            <option>Recrutador</option>
                                        </select>
                                    </div>
                                </div>

                                <div className={styles.form_group}>
                                    <label className={styles.form_label}>Palavra-passe</label>
                                    <div className={styles.input_wrap}>
                                        
                                        <input className={styles.input_field} type="password" id="reg-pwd" placeholder="Mínimo 8 caracteres"
                                            />
                                        <button className={styles.eye_btn} type="button">
                                            
                                        </button>
                                    </div>
                                    
                                </div>

                                <div className={styles.check_row}>
                                    <input type="checkbox" id="terms-check" />
                                    <label htmlFor="terms-check">
                                        Concordo com os <a href="#">Termos de Uso</a> e a <a href="#">Política de Privacidade</a> do Emprega
                                        Angola.
                                    </label>
                                </div>

                                <button className={styles.btn_primary}  >
                                    
                                    Criar conta gratuitamente
                                </button>

                                <div className={styles.or_divider}>já tem conta?</div>

                                <button className={styles.btn_outline} >  
                                    Iniciar sessão
                                </button>
                            </div>
                        </section>

                    </div>
                </div>
            </main>

        </section>
    )
}

export default Ex_12