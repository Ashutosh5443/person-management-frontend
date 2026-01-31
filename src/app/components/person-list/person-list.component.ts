import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router'; // ✅ Import ActivatedRoute
import { PersonService } from '../../services/person.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-person-list',
  standalone: false,
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.component.css']
})
export class PersonListComponent implements OnInit {
  people: any[] = [];
  loading = false;
  error = '';
  isReadOnly = false;

  constructor(
    private personService: PersonService,
    private router: Router,
    private route: ActivatedRoute // ✅ Inject ActivatedRoute
  ) {}

  ngOnInit(): void {
    // ✅ CRITICAL FIX: Subscribe to URL changes.
    // This runs automatically whenever you visit this page OR switch tabs.
    // It solves the "Click Twice" and "Refresh Needed" issues.
    this.route.url.subscribe(() => {
      this.refreshView();
    });
  }

  refreshView() {
    // 1. Determine Mode (Home vs List)
    // If we are at '/', the URL segments array is empty.
    const currentUrl = this.router.url;
    this.isReadOnly = (currentUrl === '/');

    console.log(`🔄 View Refreshed. Mode: ${this.isReadOnly ? 'Home' : 'Edit'}`);
    
    // 2. Load Data immediately
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.error = '';

    // NOTE: We do not clear this.people here to prevent flickering

    this.personService.getAllPersons()
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (res: any) => {
          if (Array.isArray(res)) {
            this.people = res;
          } else if (res && res.data) {
            this.people = res.data;
          } else {
            this.people = [];
          }
        },
        error: (err) => {
          console.error(err);
          this.error = 'Connection failed. Is backend running?';
        }
      });
  }

  // Helper: Direct Delete
  deletePerson(id: string) {
    if (confirm('Are you sure you want to delete this person?')) {
      this.personService.deletePerson(id).subscribe({
        next: () => {
          alert('Deleted successfully!');
          this.loadData(); // Reload list instantly
        },
        error: (err) => {
          alert('Failed to delete.');
        }
      });
    }
  }

  // Helper: Edit
  editPerson(id: string) {
    this.router.navigate(['/edit', id]);
  }
}