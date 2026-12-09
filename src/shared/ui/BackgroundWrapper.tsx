export const BackgroundWrapper = ({ className, children } : CLASS_APPEND_COMPONENT) => {
    return (
        <div className={className}>
            {children}
        </div>
    )
}