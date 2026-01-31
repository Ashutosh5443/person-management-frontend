import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-person-delete',
  standalone: false,
  templateUrl: './person-delete.component.html',
  styleUrls: ['./person-delete.component.css']
})
export class PersonDeleteComponent implements OnInit {
  person: any = null;
  personId: string = '';
  loading = false;
  error = '';
  debugInfo = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    // 1. Get ID from URL
    this.personId = this.route.snapshot.paramMap.get('id') || '';
    this.debugInfo = `ID from URL: ${this.personId}`;

    if (this.personId) {
      this.loadPerson();
    } else {
      this.error = 'Invalid URL. No Person ID found.';
    }
  }

  loadPerson() {
    this.loading = true;
    this.error = '';

    console.log('🟡 Requesting person details...');

    // Safety: Stop loading if it takes too long (2 seconds)
    setTimeout(() => {
      if (this.loading) {
        this.loading = false;
        this.error = 'Timeout: Server is not responding. Is "node server.js" running?';
      }
    }, 2000);

    this.personService.getPersonById(this.personId).subscribe({
      next: (res: any) => {
        this.loading = false;
        console.log('🟢 Response:', res);
        
        // Handle { data: ... } format
        if (res.data) {
          this.person = res.data;
        } else {
          this.person = res;
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('🔴 Error:', err);
        // Show the actual error message on screen
        this.error = `Failed to load: ${err.statusText || 'Unknown Error'} (${err.status || 0})`;
      }
    });
  }

  confirmDelete() {
    this.loading = true;
    this.personService.deletePerson(this.personId).subscribe({
      next: () => {
        alert('Deleted successfully!');
        this.router.navigate(['/people']);
      },
      error: (err) => {
        this.loading = false;
        alert('Failed to delete.');
      }
    });
  }

  cancel() {
    this.router.navigate(['/people']);
  }
}