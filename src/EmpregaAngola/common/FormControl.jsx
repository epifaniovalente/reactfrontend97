export const FormControl = ({ children, style }) => {
    return (
        <article className={`mb-3 flex ${style}`}>
            {children}
        </article>
    )
}