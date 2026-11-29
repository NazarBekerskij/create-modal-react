function OpenModal ({onOpen, text}) {
    return (
        <button type="button" onClick={onOpen}>{text}</button>
    )
}

export default OpenModal