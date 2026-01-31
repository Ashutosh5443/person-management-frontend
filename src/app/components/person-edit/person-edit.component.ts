import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-person-edit',
  standalone: false,
  templateUrl: './person-edit.component.html',
  styleUrls: ['./person-edit.component.css']
})
export class PersonEditComponent implements OnInit {
  form: FormGroup;
  isEditMode = false;
  id: string | null = null;

  constructor(
    private fb: FormBuilder,
    private service: PersonService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      age: ['', [Validators.required, Validators.min(1)]],
      gender: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.isEditMode = true;
      this.service.getPersonById(this.id).subscribe((res: any) => {
        this.form.patchValue(res.data);
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    if (this.isEditMode && this.id) {
      this.service.updatePerson(this.id, this.form.value).subscribe(() => {
        this.router.navigate(['/people']);
      });
    } else {
      this.service.addPerson(this.form.value).subscribe(() => {
        this.router.navigate(['/people']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/people']);
  }
}
