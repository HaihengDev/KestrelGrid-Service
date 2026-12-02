package com.demo.ecommerce_web_service_api.controllers;

import com.demo.ecommerce_web_service_api.services.BaseService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

public abstract class BaseController<T> {
  protected BaseService<T> service;

  protected BaseController(BaseService<T> service) {
    this.service = service;
  }

  @GetMapping
  public List<T> findAll() {
    return service.getAll();
  }

  @GetMapping("/{id}")
  public T findById(@PathVariable String id) {
    return service.getById(id);
  }

  @PostMapping
  public T insert(@RequestBody T data) {
    return service.create(data);
  }

  @PutMapping("/{id}")
  public T update(@PathVariable String id, @RequestBody T newData) {
    return service.update(id, newData);
  }

  @DeleteMapping("/{id}")
  public void delete(@PathVariable String id) {
    service.delete(id);
  }
}
