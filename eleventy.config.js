export default function(eleventyConfig){
    //eleventyConfig.addPassthroughCopy("src/sections");
    eleventyConfig.addPassthroughCopy("src/js");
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
