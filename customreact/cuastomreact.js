const reactElement={
    type: 'a',
    props:{
        href: 'https://www.google.com',
        target: '_blank',
    },
    children: 'Google'
}

const mainContainer = document.querySelector('#root')

customRender(reactElement, mainContainer)

function customRender(reactElement, container){
    const domElement = document.createElement(reactElement.type)
    
    // Set attributes dynamically using loop
    for (let key in reactElement.props){
        const value = reactElement.props[key]
        domElement.setAttribute(key, value)
    }
    
    domElement.textContent = reactElement.children
    container.appendChild(domElement)
}