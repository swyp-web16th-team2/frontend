declare global {
    interface LAYOUT_CHILD {
        children? : React.ReactElement
    }

    interface CLASS_APPEND_COMPONENT extends LAYOUT_CHILD {
        className? : string
    }

    interface FORM_CHAPTER_IS_EDIT {
        isEdit? : boolean
    }
}

export {}