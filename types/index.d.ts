declare module '*.njk' {
    const template: (context?: object) => string | null | Promise<string | null>;

    export default template;
}
