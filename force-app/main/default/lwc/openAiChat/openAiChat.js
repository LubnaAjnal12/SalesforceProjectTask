import { LightningElement, track } from 'lwc';
import getGroqResponse from '@salesforce/apex/OpenAIController.getGroqResponse';

export default class OpenAiChat extends LightningElement {
    @track prompt = '';
    @track response;
    @track error;

    handleInput(event) {
        this.prompt = event.target.value;
    }

    askGroq() {
        this.response = null;
        this.error = null;

        if (!this.prompt) {
            this.error = '⚠️ Please enter a question!';
            return;
        }

        getGroqResponse({ userPrompt: this.prompt })
            .then(result => {
                this.response = result;
            })
            .catch(error => {
                this.error = error.body ? error.body.message : error.message;
            });
    }
}
