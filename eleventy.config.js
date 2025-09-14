export default function(eleventyConfig){
    //eleventyConfig.addPassthroughCopy("src/sections");
    return {
        dir:{
            input: "src",
            output: "_site"
        },
        templateFormats: ["md","njk","html"],
        markdownTemplateEngine: "njk",
        dataTemplateEngine: "njk",
        htmlTemplateEngine: "njk",
    }


}
