<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Producto;
use Illuminate\Http\Request;

class ProductoController extends Controller
{
    public function index()
    {
        $productos = Producto::with(['marca', 'proveedor'])->get();
        return response()->json($productos, 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'precio' => 'required|numeric',
            'stock' => 'required|integer',
            'marca_id' => 'required|exists:marcas,id',
            'proveedor_id' => 'required|exists:proveedores,id'
        ]);

        $producto = Producto::create($request->all());

        return response()->json($producto, 201);
    }

    public function show(string $id)
    {
        $producto = Producto::with(['marca', 'proveedor'])->findOrFail($id);
        return response()->json($producto, 200);
    }

    public function update(Request $request, string $id)
    {
        $producto = Producto::findOrFail($id);

        $request->validate([
            'nombre' => 'required|string|max:255',
            'precio' => 'required|numeric',
            'stock' => 'required|integer',
            'marca_id' => 'required|exists:marcas,id',
            'proveedor_id' => 'required|exists:proveedores,id'
        ]);

        $producto->update($request->all());

        return response()->json($producto, 200);
    }

    public function destroy(string $id)
    {
        $producto = Producto::findOrFail($id);
        $producto->delete();

        return response()->json([
            'message' => 'Producto eliminado correctamente'
        ], 200);
    }
}