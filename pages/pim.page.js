export class PimPage {
    constructor(page) {
      this.page = page;
      this.pimMenu = page.getByRole('link', { name: 'PIM' });
      this.addBtn = page.getByRole('button', { name: 'Add' });
      this.firstName = 'input[name="firstName"]';
      this.lastName = 'input[name="lastName"]';
      this.saveBtn = page.getByRole('button', { name: 'Save' });
      this.toast = '.oxd-toast-content';
    }
  
    async goToPIM() {
      await this.pimMenu.click();
    }
  
    async clickAdd() {
      await this.addBtn.click();
    }
  
    async addEmployee(first, last) {
      await this.page.fill(this.firstName, first);
      await this.page.fill(this.lastName, last);
      await this.saveBtn.click();
    }
  
    getToast() {
      return this.page.locator(this.toast);
    }
  }