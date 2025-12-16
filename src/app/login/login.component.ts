import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

    constructor(){}
  
    ngOnInit(): void {
    }
  
    // For the visibility and non visibility of password
    hide:boolean=true;
  
    // Create a property loginForm and set it to new FormGroup
    loginForm:FormGroup = new FormGroup({
      // the Validators provides validator functions that need to be applied to the control value
      mob: new FormControl('',[Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]),
      username: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.pattern("^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,16}$")])
    })

}