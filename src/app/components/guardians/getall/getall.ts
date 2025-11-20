import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { GuardianService } from '../../../services/guardian.service';
import { GuardianResponseI } from '../../../models/guardian';

@Component({
  selector: 'app-guardians-getall',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, Button, ConfirmDialog, Toast],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html',
  styleUrls: ['./getall.css']
})
export class GetallComponent implements OnInit, OnDestroy {
  items: GuardianResponseI[] = [];
  loading = false;
  sub = new Subscription();

  constructor(private svc: GuardianService, private cs: ConfirmationService, private ms: MessageService){}

  ngOnInit(){ this.load(); this.sub.add(this.svc.list$.subscribe(x=>this.items=x)); }
  ngOnDestroy(){ this.sub.unsubscribe(); }

  load(){ this.loading=true; this.sub.add(this.svc.getAll().subscribe({ next: d=>{ this.items=d; this.loading=false; }, error: e=>{ this.loading=false; this.ms.add({severity:'error', summary:'Error', detail:'No se pudieron cargar los acudientes'}); } })); }

  confirmDelete(g:GuardianResponseI){
    this.cs.confirm({ message:`Eliminar a ${g.name}`, accept: ()=> this.delete(g.id) });
  }

  delete(id:number){ this.sub.add(this.svc.delete(id).subscribe({ next: ()=> this.ms.add({severity:'success', summary:'Eliminado', detail:'Acudiente eliminado'}), error: ()=> this.ms.add({severity:'error', summary:'Error', detail:'No se pudo eliminar'}) })); }
}

