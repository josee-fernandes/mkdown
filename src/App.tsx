import { useState, useEffect, useCallback } from 'react'

import { marked } from 'marked'
import DOMPurify from 'dompurify';

import './index.css'
import { ShadowMarkdown } from './components/ShadowMarkdown';

const str = `
- teste
- teste 2
  - teste 2.1
  - teste 2.2
  - teste 2.3
    - teste 2.3.1
- teste 3
`

// const renderer: Renderer = {
//   heading({ tokens, depth }) {
//     const text: string = this.parser.parseInline(tokens)
//     const escapedText: string = text.toLowerCase().replace(/[^\w]+/g, '-')
//     return `
//       <h${depth} class="text-2xl font-bold cursor-pointer mt-4">
//         <a name="${escapedText}" href="#${escapedText}">
//           <span class="header-link">🔗</span>
//           ${text}
//         </a>
//       </h${depth}>`
//   },
//   paragraph({ tokens }) {
//     const text: string = this.parser.parseInline(tokens)
//     return `<p class="text-base m-0">${text}</p>`
//   },
//   list(token: Tokens.List) {
//     const tag = token.ordered ? 'ol' : 'ul'
//     const items = (token.items || [])
//       .map((item) => this.listitem(item as Tokens.ListItem))
//       .join('')
//     return `<${tag} class="relative top-0 left-0 group group-first:ml-4 flex flex-col">${items}</${tag}>`
//   },
//   listitem(token: Tokens.ListItem) {
//     // const content = this.parser.parse(token.tokens || [])
//     const content = this.parser.parse(
//       token.tokens
//         .map(t => {
//           if (t.type === 'text') {
//             t.text = `➡️ ${t.text}`
//           }

//           // @ts-expect-error - TODO: fix since tokens can exist
//           if (t.tokens) {
//             // @ts-expect-error - TODO: fix since tokens can exist
//             t.tokens = t.tokens.map(t => {
//               if (t.type === 'text') {
//                 t.text = `➡️ ${t.text}`
//               }
//               return t
//             })
//           }

//           return t
//         })
//         .filter(t => t !== undefined)
//     )
//     return `<li class="text-base">${content}</li>`
//   },
//   code({ text }) {
//     return `<pre class="bg-gray-950 p-2 rounded-md">${text}</pre>`
//   },
// }

// marked.use({ renderer })

export const App = () => {
  const [text, setText] = useState(str)
  const [parsed, setParsed] = useState('')
  
  const updateParsed = useCallback(async () => {
    const _parsed = await marked.parse(text)
    const purified = DOMPurify.sanitize(_parsed)

    setParsed(purified)
  }, [text])

  useEffect(() => {
    updateParsed()
  }, [text, updateParsed])

  return (
    <div className="flex p-10 w-screen h-screen bg-white dark:bg-black">
      <div className="flex w-full gap-10">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border-2 border-violet-500 rounded flex-1 text-black dark:text-white overflow-x-hidden overflow-y-auto p-4"
        />
        {/* <div className="flex-1 overflow-x-hidden overflow-y-auto text-black dark:text-white">
          <div dangerouslySetInnerHTML={{ __html: parsed }} />
        </div> */}
        <div className="flex-1 overflow-x-hidden overflow-y-auto">
          <ShadowMarkdown html={parsed} />
        </div>
      </div>
    </div>
  )
}
