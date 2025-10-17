import { LightningElement } from 'lwc';

export default class ParentComp extends LightningElement 
{
    handleReset()
    {
        this.template.querySelector('c-child-comp').resetValue();
    }
}