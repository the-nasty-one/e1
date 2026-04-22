export const REGEX = {
    BASE64: /^data:[^;]+;base64,/,
    FILENAME: /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/,

    WHITESPACE: {
        ALL_INSTANCES: /\s+/g,
        SINGLE_CHARACTER: /\s/,
    },

    // https://stackoverflow.com/a/2970667/1016460
    WORD_FROM_STRING: {
        ALL_INSTANCES: /^\w|[A-Z]|\b\w/g,
        FIRST_INSTANCE: /^[A-Z]/,
        LAST_INSTANCE: /\w$/,
    },
}
