console.clear();
function h(tag, props, children){



return {
  tag,
  props,
  children
}
}

// function mount(vnode, container){
//   // console.log(vnode)
//   const el = (vnode.el = document.createElement(vnode.tag));
//   for(const key in vnode.props){
//     el.setAttribute(key, vnode.props[key]);
//   }

//  if(typeof vnode.children === "string"){
//   el.textContent = vnode.children;
//  }
//   else{
//     vnode.children.forEach(c=>mount(c,el));
//   }
//   container.appendChild(el);
// }

// function unmount(vnode){
//   console.log(vnode.el, 11)
//   vnode.el.parentNode.removeChild(vnode.el);

// }




// function mount(nodev,container){
  
//   const el = (nodev.el = document.createElement(nodev.tag));

//   for(let props in nodev.props){
//     el.setAttribute(props, nodev.props[props]);
//   }
//   if(typeof nodev.children == "string"){
//     el.textContent = nodev.children;
//   }
//   else{
//       nodev.children.forEach((x)=>mount(x,el));
//   }
// container.appendChild(el);
// }
// function unmount(nodev){
//   nodev.el.parentNode.removeChild(nodev.el)
//   // console.log(nodev.el.parentNode);
// }


function mount(vnode,container){
    const el = (vnode.el = document.createElement(vnode.tag));
    for(let props in vnode.props){
        el.setAttribute(props,vnode.props[props]);
    }
    if(typeof vnode.children === "string"){
        el.textContent = vnode.children;
    }
    else{
        vnode.children.forEach(x=>mount(x,el));
    }
    container.appendChild(el);
}

function unmount(nodev){
    nodev.el.parentNode.removeChild(nodev.el);
}

function patch(n1,n2){
    const el = (n2.el = n1.el);
    console.log(n2,n2.el, n1.el,n1,9000);
    if(n1.tag !== n2.tag){
        mount(n2,el.parentNode);
        unmount(n1);
    }
    else{
        if(typeof n2.children === "string"){
            if(n1.children !== n2.children){
                el.textContent = n2.children;
            }
        }
        else{
            if(typeof n1.children === "string"){
                el.textContent = '';
                n2.children.forEach(x=>mount(x,el))
            }
            else{
                const c1 = n1.children || [];
                const c2 = n2.children || [];

                const min = Math.min(c1.length,c2.length);
                for(let i = 0; i < min; i++){
                    patch(c1[i],c2[i]);
                }
                if(c1.length > c2.length){
                    c1.slice(c2.length).forEach(x=>unmount(x));
                }
                else if(c1.length < c2.length){

                    c2.slice(c1.length).forEach(x=>mount(x, el))

                }

            }
        }
    }
}
//n1
/*
{tag: 'div', props: {class: 'container'}, 
    children: [
        {tag: 'h1', props: undefined, children: 'Birds', el: <h1>}, 
        {tag: 'div', props: {style: 'background-color:red'}, 
        children: [
            {tag: 'h3', props: undefined, children: 'grrrrrrrrrrrrr', el: <h3>}], el: <div style='background-color:red'>}
        ], el: <div class='container'>}
*/

//n2
// {tag: 'div', props: {class: 'container'}, children: 'eee', el: <div class='container'>}
function render(message){
  
}

  const node1 = h('div', { class: 'container' }, [
        h('h1', null, 'Hello World 🌍'),
        h('p', null, 'Thanks for reading the marc.dev blog 😊'),
        h('div',{style:"background-color:brown"},[h('h3', null, 'grapher'), h('strike', null, "BOOOLDED")]),
        h('button',{style:"background:green"}, "clickes")
    ])
    const node2 = h('div', { class: 'container' }, [
        h('h1', null, 'Worldie'),
        h('div',{style:"background-color:green"},[h('h3', null, 'jiadsfsfdfd')])
    ])
    const node3= h('div', { class: 'container' }, [
        h('h1', null, 'Birds'),
        h('div',{style:"background-color:red"},[h('h3', null, 'grrrrrrrrrrrrr')])
    ])
    const node4= h('div', { class: 'container' }, "eee")

    // Mount the node to the DOM
    mount(node1, document.getElementById('app'))
    mount(node2, document.getElementById('app'))
    // mount(node4, document.getElementById('app'))
    // mount(node3, document.getElementById('app2'))
    // mount(node3,document.getElementById('app2'))
    // console.log(node3)
    // console.log(node4)
    // unmount(node1)
setTimeout(() => {
    patch(node2,node1)
    // patch(node4,node3)
}, 1000)
    // mount(node1, document.getElementById('app'))