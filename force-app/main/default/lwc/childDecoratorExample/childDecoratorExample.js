import { LightningElement, api } from 'lwc';

export default class ChildDecoratorExample extends LightningElement 
{
    // @api message; //Declared as Public Property

    // get upperMessage() {
    //     return this.message ? this.message.toUpperCase() : '';
    // }

    handleClick() {
        // Fire a custom event with data
        this.dispatchEvent(
            new CustomEvent('callparent', {
                detail: { message: 'Hello Parent Component!' }
            })
        );
    }
}