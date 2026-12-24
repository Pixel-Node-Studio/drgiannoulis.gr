// Rebuild after adding new Tailwind classes (run in the site folder):
//   npx tailwindcss@3.4.17 -c assets/tailwind.config.js -o assets/tailwind.css --minify
const cfgs=[{
            theme: {
                extend: {
                    colors: {
                        navy: '#1a365d',
                    },
                    fontFamily: {
                        sans: ['Lato', 'sans-serif'],
                        serif: ['Georgia', 'serif'],
                    }
                }
            }
        }];
function merge(a,b){for(const k in b){if(b[k]&&typeof b[k]==="object"&&!Array.isArray(b[k])){a[k]=merge(a[k]||{},b[k])}else a[k]=b[k]}return a}
module.exports=cfgs.reduce(merge,{});
module.exports.content=["./*.html","./*/*.html","./js/**/*.js","./*.js"];
