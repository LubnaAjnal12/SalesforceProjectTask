import { LightningElement } from 'lwc';

export default class LifecycleHooksExample extends LightningElement 
{

    // Define a variable to toggle the visibility of the child component 
    isVisible = true;

    // Define Constructor in lwc - 1
    constructor()
    {
        super();  // always call super first whenever you define a constructor because it is initializing all the things in that component
        console.log('Constructor Called');
    }

    // Connected Callback is called when the component is inserted into the DOM - 2
    connectedCallback()
    {
        console.log('Connected Callback Called');
    }

    // Rendered Callback is called when the component is rendered - 3
    renderedCallback()
    {
        console.log('Rendered Callback Called');
    }

    // error callback is called when there is an error in the component - 5
    errorCallback()
    {
        console.log('Error Callback Called');
    }

    handleClick()
    {
        if(this.isVisible == true)
        {
            this.isVisible = false;
        }else{
            this.isVisible = true;
        }

    }
}