import { LightningElement, api } from 'lwc';

export default class ChildComp extends LightningElement 
{
    @api resetValue(){
        console.log('Reset the Value!');
    }
}