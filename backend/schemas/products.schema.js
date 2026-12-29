// JSON schema
export const productQuerySchema = {
    type: 'object',
    properties: {
        brand: {
            type: "string"
        },
        search: {
            type: "string"
        },
        category: {
            type: "string"
        },
        minPrice: {
            type: "number",
            minimum: 0
        },
        maxPrice: {
            type: "number",
            minimum: 0
        },
        sort: {
            type: "string",
            enum: ["price_asc", "price_desc", "rating_asc", "rating_desc"]
        }
    }
}

export const productParamsSchema = {
    type: "object",
    properties: {
        id: {
            type: "integer",
            minimum: 1
        }
    },
    required: ['id']
}