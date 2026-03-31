import { styles } from "./form1.modules.css";

function Form1 () {
    return (
        <section>
            <form className={styles.form}>
                <div className={styles.title}>OTP</div>
                <div className={styles.title}>Verification Code</div>
                <p className={styles.message}>
                    We have sent a verification code to your mobile number
                </p>
                <div className={styles.inputs}>
                    <input id="input1" type="text" maxLength={1} />
                    <input id="input2" type="text" maxLength={1} />
                    <input id="input3" type="text" maxLength={1} />
                    <input id="input4" type="text" maxLength={1} />
                </div>
                <button className={styles.action}>verify me</button> </form>
        </section>
    );
}


export default Form1;