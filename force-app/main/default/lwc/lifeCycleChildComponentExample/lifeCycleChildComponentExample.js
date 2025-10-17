import { LightningElement } from 'lwc';

export default class LifeCycleChildComponentExample extends LightningElement 
{

    constructor()
    {
        super();
        console.log('Child Constructor Called');
    }

    connectedCallback()
    {
        console.log('Child Connected Callback Called');
    }

    renderedCallback()
    {
        console.log('Child Rendered Callback Called');
    }
    
    // disconnectedCallback is called when the component is removed from the DOM - 4
    disconnectedCallback()
    {
        console.log('Child Disconnected Callback Called');
    }
}