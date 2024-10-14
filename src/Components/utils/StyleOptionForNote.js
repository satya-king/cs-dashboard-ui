import DOMPurify from "dompurify";

export const options = {
    inlineStyleFn: (styles) => {
      let key = 'color-';
      let sizeKey="fontsize-"
      let fontFamily='fontfamily-';
      let backgroundColor='bgcolor-'
      let color = styles.filter((value) => value.startsWith(key)).first();
      let size = styles.filter((value) => value.startsWith(sizeKey)).first();
      let font =styles.filter((value) => value.startsWith(fontFamily)).first();
      let bgColor=styles.filter((value) => value.startsWith(backgroundColor)).first();
      if(size || color || font || backgroundColor){
        return {
            element: 'span',
            style: {
              fontSize:size!==undefined?size.replace(sizeKey,''):'',
              color: color!==undefined?color.replace(key, ''):'',
              fontFamily:fontFamily!==undefined?fontFamily.replace(font,''):'',
              backgroundColor:backgroundColor!==undefined?backgroundColor.replace(bgColor,''):''
            },
        };
      }
    },
    blockStyleFn: (block) => {
        if (block.getData().get('color')) {
          return {
            style: {
              color: block.getData().get('color'),
            },
          }
        }
      },
      entityStyleFn: (entity) => {
        const entityType = entity.get('type').toLowerCase();
        if (entityType === 'image') {
          const data = entity.getData();
          return {
            element: 'img',
            attributes: {
              src: data.src,
            },
            style: {
              // Put styles here...
            },
          };
        }
      },
  };

  export const createMarkup = (html) => {
    return {
      __html: DOMPurify.sanitize(html)
    };
  };